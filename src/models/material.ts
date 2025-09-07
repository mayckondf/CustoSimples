import Realm, { BSON, Results } from 'realm'

import { MaterialCreationSchemaTypeOutput } from '@screens/material/add/add-material.utils'
import { realmInstanceRef } from '@src/database'

export class Material extends Realm.Object<MaterialCreationSchemaTypeOutput> {
  _id!: BSON.ObjectId
  name!: string
  price!: number
  imageBase64?: string
  quantity!: number
  unit!: MaterialCreationSchemaTypeOutput['unit']

  static async create(materialProps: MaterialCreationSchemaTypeOutput) {
    return new Promise((resolve, reject) => {
      try {
        const realm = realmInstanceRef.current
        realm.write(() => {
          resolve(realm.create('Material', { _id: new BSON.ObjectId(), ...materialProps }))
        })
      } catch (err) {
        reject(err)
      }
    })
  }

  static async getMaterials({ filter }: { filter?: [string, string] } = {}) {
    return new Promise<Results<Material>>((resolve, reject) => {
      try {
        const realm = realmInstanceRef.current
        if (filter && filter[1]) return resolve(realm.objects(this).filtered(...filter))
        resolve(realm.objects(this))
      } catch (err) {
        reject(err)
      }
    })
  }

  static async getMaterial(materialID: string) {
    return new Promise<Material | null>((resolve, reject) => {
      try {
        const realm = realmInstanceRef.current
        const material = realm.objectForPrimaryKey('Material', new BSON.ObjectId(materialID))
        resolve(material as Material | null)
      } catch (err) {
        reject(err)
      }
    })
  }

  async update(materialProps: Partial<MaterialCreationSchemaTypeOutput>) {
    const realm = realmInstanceRef.current
    realm.write(() => {
      const material = realm.objectForPrimaryKey('Material', new BSON.ObjectId(this._id.toString()))
      if (material) {
        Object.keys(materialProps).forEach(key => {
          material[key] = materialProps[key as keyof MaterialCreationSchemaTypeOutput]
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
    name: 'Material',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      name: 'string',
      quantity: 'double',
      price: 'double',
      unit: 'string',
      imageBase64: 'string?',
    },
  }
}
