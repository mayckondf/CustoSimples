import { Material } from '@src/models/material'
import { MaterialQuantity, Product } from '@src/models/products'
import { MutableRefObject, createRef } from 'react'
import { App, Credentials, Realm } from 'realm'

export const realmInstanceRef = createRef() as MutableRefObject<Realm>
export const app = new App({ id: 'custosimples-ockepxv' })

export async function initializeRealm() {
  const credentials = Credentials.anonymous()
  const user = await app.logIn(credentials)

  const realm = new Realm({
    schema: [Material, Product, MaterialQuantity],
    sync: {
      user,
      flexible: true,
      onError: (_session, error) => console.error(error),
    },
  })

  await realm.subscriptions.update(subs => {
    subs.add(realm.objects(Material))
    subs.add(realm.objects(Product))
  })

  realmInstanceRef.current = realm
  return realm
}
