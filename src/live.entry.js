// Outlier's online rooms: Google's Firestore library, cut down to live updates for one document at a time.
import {initializeApp,deleteApp} from '@firebase/app';
import {Component} from '@firebase/component';
import {initializeFirestore,connectFirestoreEmulator,doc,onSnapshot,updateDoc,setDoc,deleteDoc,serverTimestamp,terminate} from '@firebase/firestore';
let n=0;
// token(force) gives the login token the game already has, so there's no second login
export function open({key,project,uid,token,emulator}){
  const app=initializeApp({apiKey:key,projectId:project},'room'+(++n));
  app.container.addComponent(new Component('auth-internal',()=>({getUid:()=>uid,getToken:async f=>({accessToken:await token(f)}),addAuthTokenListener:fn=>{Promise.resolve().then(()=>fn(uid))},removeAuthTokenListener(){}}),'PRIVATE'));
  const db=initializeFirestore(app,{});if(emulator)connectFirestoreEmulator(db,...emulator);
  const ref=c=>doc(db,'rooms',c);
  return {uid,
    watch:(c,cb,bad)=>onSnapshot(ref(c),{includeMetadataChanges:true},s=>cb({ok:s.exists(),d:s.data({serverTimestamps:'estimate'}),pending:s.metadata.hasPendingWrites,cached:s.metadata.fromCache}),bad),
    make:(c,d)=>setDoc(ref(c),{...d,at:serverTimestamp()}),
    write:(c,d)=>updateDoc(ref(c),{...d,at:serverTimestamp()}),
    drop:c=>deleteDoc(ref(c)),
    close:()=>terminate(db).then(()=>deleteApp(app)).catch(()=>{})};
}
