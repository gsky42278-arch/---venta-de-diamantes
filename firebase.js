const firebaseConfig = {
apiKey: "TU API KEY",
authDomain: "TU APP",
projectId: "TU ID",
};
firebase.initializeApp(firebaseConfig);

function loginGoogle(){
const provider=new firebase.auth.GoogleAuthProvider();
firebase.auth().signInWithPopup(provider);
}
