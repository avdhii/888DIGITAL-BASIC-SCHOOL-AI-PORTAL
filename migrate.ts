import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import * as fs from 'fs';

const firebaseConfig = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf-8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function migrateData() {
  const collections = ['students', 'staff', 'notices', 'gallery', 'results', 'homework'];
  
  const map: Record<string, string> = {
    'ups-saidpur': 'UPS SAIDPUR BB NAGAR',
    'ps-bb-nagar': 'PS BB NAGAR BB NAGAR'
  };

  for (const collName of collections) {
    const colRef = collection(db, collName);
    const snapshot = await getDocs(colRef);
    let updated = 0;
    
    for (const d of snapshot.docs) {
      const data = d.data();
      if (data.schoolId && map[data.schoolId]) {
        await updateDoc(doc(db, collName, d.id), {
          schoolId: map[data.schoolId]
        });
        updated++;
      }
    }
    console.log(`Updated ${updated} documents in ${collName}`);
  }
}

migrateData().then(() => {
  console.log('Migration complete');
  process.exit(0);
}).catch(e => {
  console.error(e);
  process.exit(1);
});
