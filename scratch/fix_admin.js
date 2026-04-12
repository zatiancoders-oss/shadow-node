const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const bcrypt = require('bcryptjs');

const serviceAccount = {
  projectId: "shadow-b8c05",
  clientEmail: "firebase-adminsdk-fbsvc@shadow-b8c05.iam.gserviceaccount.com",
  privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDDBnDjekDNz24n\nawhXxZoH0RR3h/WLcOnrGfYULLsJbD1d2cYnToLjdOWjnVJuFvH+eYkZWWxYWU1Q\nR6nvysHECsBnLqc8InmtyHSnWzywKlGuPIwpIMxVuKHCOEzcCZOopp9NZrsxy8lz\nYzQVGfEDsGPuD2mh8XYabgSz7z+JlMb2lYdk9C72Q9V0ToehdRYGkhv1BhdtavQp\nMEDkUoox3o2gIk259VFrWg9WgD0QcLBQZELn0xRMrHxj2QBvbBh/v7Ka5G4cw9W5\nAJTgcI7YgaRS3UGY1ldz5+tJLNA2mX/fz244xunqrPKFSYJOCYLjnRPEij4IN4aW\nnds0mXt/AgMBAAECggEANNRU1joyvc24ADONQgGENSPdEHgi+s/ufcI9l796NxY8\nFWU9uT4aVLVA0651Ot86VH3ltpkzsUcXm2yeSxe4n3tuHUVVBgQsw/euKfucF/iO\nwc0jBq0czQfDwdHweBacCi6Arr3qbZXPj1NLM4AgeqhYmY9RRQ4cuRIecgOYSZMr\nJS/mowzUuBYG/vgrck+yDKiBE5XNsmk2f5oee6s82uhRHSsV68pS0g9lgEnFSuFD\nXHExijbJADzKrtqxSPdo8kgh6wlwAooqvE9qamdlxwbXfQv0F0i7eo/wEbVf63xn\nDIBapLvsMQpFjMmWwWdn10vjp0o0XSCW09kJ55n2oQKBgQD2SCQ76EbS6P7IZHQR\n4+geK84XybJhcKMB603gwAZ40FHr+h/gGzbiEjgNB+JZS3QClDCip+ZuOhMUL8em\nrukxG4EGwB6cl/CDEQdwYzqeAXgRZwSL9k6c5NCydwPgTLUswH1ITK6lDFxthjko\nbEPVfnzWvEIgH4CzyzZo0Gs8sQKBgQDKuIWDrs8igJ6oBTV87dsesnt8rT1Il+2c\n5E/ozdpJJ+jkEyqwFYh7Bd45+SUZPoapPYcL537k7fX01VKDVH6qZiWp+j8mAawR\nQQ4G28BmYvJZob/rXFmhkI44z8YxlbPk8JRc9mWiSEf5bGFxIJHC7bPbkHeXwQuO\nevEefGiHLwKBgQC0OLp7NFCPinzXe9sMNHDpkzivY6Ordldy0hQdQaf6xMcOHe0x\ne/i/moF1160llvd/451rid4wD0Ni5Ev/h8ORcgULQY+lG/KeltmQvqxob77DTVWg\nbk+8tBycXEdz3e4+n2WOgL7UfKUuaKhvEjrZgkQsh3sEMsllyHE6ZjnzIQKBgEEI\nMMytp4VJ/ZupEB+jrkeKulKkwKQpGPDbzUbBwuT1CKEiBO+3+LB+kWvHoT8X79sb\nAdevy+Vk8SI5zN6UnI3NdwewX9Gxd6GRXQ6WMIKn+1cFrKu0VIyf8wAGp24AuFUZ\nWH76DGCjD3PUcO35pMkDuE8XaUYlh6+NgQxmnKHBAoGAPK8njQgpewo/FKyuDqww\nfW8DlLMZ9FwtDXbLmWm2Z/WKpB87D51Ilo7mFMohCxDzq8xnGG/vtrMSaLVNH2Ki\nxQfY9nPj78KyciPDr+VXXf3sF9r7zTkF+EQ3z3iPf6znQEwT9nc9JxG0eDLNFq+W\n6ZqV4OAozLzFBZYKrbeYS9A=\n-----END PRIVATE KEY-----\n".split(String.raw`\n`).join('\n'),
};

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

async function fixAdmin() {
  const newPassword = "ShadowNode@2026";
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  const snapshot = await db.collection('users').get();
  
  if (snapshot.empty) {
    console.log("No users found.");
    return;
  }

  // Update the first user found or search for a specific one
  const firstUser = snapshot.docs[0];
  await firstUser.ref.update({ 
    role: "ADMIN",
    password: hashedPassword 
  });

  console.log(`Updated user ${firstUser.data().email} to ADMIN with new password.`);
  console.log(`New Password: ${newPassword}`);
}

fixAdmin();
