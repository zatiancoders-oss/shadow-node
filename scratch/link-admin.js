const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

// Using native fetch in Node 22
const PTERO_URL = "https://panel.yourdomain.com"; 
const PTERO_API_KEY = "ptla_UZHdOPPjnd7XRl08OacTY01t6SqYHvyCARTevGkwEZb";

const url = "file:./dev.db";
const adapter = new PrismaBetterSqlite3({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = "admin@shadownode.com";
  
  try {
    console.log(`Searching for Pterodactyl user: ${email}...`);
    
    let pteroId = 1; // Default dummy for local testing
    
    try {
        const response = await fetch(`${PTERO_URL}/api/application/users?filter[email]=${email}`, {
            headers: {
                "Authorization": `Bearer ${PTERO_API_KEY}`,
                "Accept": "Application/vnd.pterodactyl.v1+json",
            },
        });
        const data = await response.json();
        if (data.data && data.data.length > 0) {
            pteroId = data.data[0].attributes.id;
            console.log(`Found existing Pterodactyl user with ID: ${pteroId}`);
        } else {
            console.log("User not found on panel, using dummy ID 1 for testing.");
        }
    } catch (e) {
        console.log("Could not connect to Pterodactyl Panel, using dummy ID 1 for testing.");
    }

    await prisma.user.update({
      where: { email },
      data: { pterodactyl_id: pteroId }
    });
    
    console.log(`SUCCESS: Admin account linked to Pterodactyl ID: ${pteroId}`);
  } catch (error) {
    console.error("Error linking admin:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
