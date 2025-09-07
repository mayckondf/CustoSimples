import Realm, { BSON, Results } from 'realm'

import { realmInstanceRef } from '@src/database'
import { Material } from './material'
import { ProductSchemaTypeOutput } from '@screens/product/add/add.utils'

export class Product extends Realm.Object<ProductSchemaTypeOutput> {
  _id!: BSON.ObjectId
  name!: string
  weight!: number
  imageBase64?: string
  typeOfWeight?: string
  materialQuantities!: Realm.List<MaterialQuantity>

  static async create(materialProps: ProductSchemaTypeOutput) {
    return new Promise((resolve, reject) => {
      try {
        const realm = realmInstanceRef.current
        realm.write(() => {
          resolve(realm.create('Product', { _id: new BSON.ObjectId(), ...materialProps }))
        })
      } catch (err) {
        reject(err)
      }
    })
  }

  static async getProducts({ filter }: { filter?: [string, string] } = {}) {
    return new Promise<Results<Product>>((resolve, reject) => {
      try {
        const realm = realmInstanceRef.current
        if (filter && filter[1]) return resolve(realm.objects(this).filtered(...filter))
        resolve(realm.objects(this))
      } catch (err) {
        reject(err)
      }
    })
  }

  static async getProduct(productID: string) {
    return new Promise<Product | null>((resolve, reject) => {
      try {
        const realm = realmInstanceRef.current
        const product = realm.objectForPrimaryKey('Product', new BSON.ObjectId(productID))
        resolve(product as Product | null)
      } catch (err) {
        reject(err)
      }
    })
  }

  async update(productProps: Partial<ProductSchemaTypeOutput>) {
    const realm = realmInstanceRef.current
    realm.write(() => {
      const product = realm.objectForPrimaryKey('Product', new BSON.ObjectId(this._id.toString()))
      if (product) {
        Object.keys(productProps).forEach(key => {
          product[key] = productProps[key as keyof ProductSchemaTypeOutput]
        })
      }
    })
  }

  async delete() {
    return new Promise((resolve, reject) => {
      const realm = realmInstanceRef.current
      try {
        realm.write(() => {
          resolve(realm.delete(this))
        })
      } catch (err) {
        reject(err)
      }
    })
  }

  static schema = {
    name: 'Product',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      name: 'string',
      weight: 'double',
      typeOfWeight: 'string?',
      materialQuantities: 'MaterialQuantity[]',
      imageBase64: 'string?',
    },
  }
}

export class MaterialQuantity extends Realm.Object {
  quantity!: number
  material!: Material

  static schema: Realm.ObjectSchema = {
    name: 'MaterialQuantity',
    embedded: true,
    properties: {
      quantity: 'double',
      material: 'Material',
    },
  }
}
