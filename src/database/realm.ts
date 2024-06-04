import { Material } from '@src/models/material'
import { MutableRefObject, createRef } from 'react'
import { App, Credentials, Realm } from 'realm'

export const realmInstanceRef = createRef() as MutableRefObject<Realm>
export const app = new App({ id: 'custosimples-ockepxv' })

export async function initializeRealm() {
  const credentials = Credentials.anonymous()
  const user = await app.logIn(credentials)

  const realm = new Realm({
    schema: [Material],
    sync: {
      user,
      flexible: true,
      onError: (_session, error) => console.error(error),
    },
  })

  await realm.subscriptions.update(subs => {
    subs.add(realm.objects(Material))
  })

  realmInstanceRef.current = realm
  return realm
}
