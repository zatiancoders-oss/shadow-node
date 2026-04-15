const PTERO_URL = "https://panel.shadownode.fun";
const PTERO_KEY = "ptla_HZ6F7rxAtFLC4ZHNxH4XvhBAPjjECjSY492rVgYJPLp";

async function listNests() {
  try {
    const response = await fetch(`${PTERO_URL}/api/application/nests`, {
      headers: {
        'Authorization': `Bearer ${PTERO_KEY}`,
        'Accept': 'application/json',
      }
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`Failed to fetch nests: ${err}`);
    }

    const data = await response.json();

    for (const nest of data.data) {
      console.log(`Nest: ${nest.attributes.name} (ID: ${nest.attributes.id})`);
      
      const eggsResponse = await fetch(`${PTERO_URL}/api/application/nests/${nest.attributes.id}/eggs`, {
        headers: {
          'Authorization': `Bearer ${PTERO_KEY}`,
          'Accept': 'application/json',
        }
      });
      
      if (!eggsResponse.ok) continue;
      const eggsData = await eggsResponse.json();
      
      for (const egg of eggsData.data) {
        console.log(`  - Egg: ${egg.attributes.name} (ID: ${egg.attributes.id})`);
      }
    }
  } catch (error) {
    console.error("Error fetching data:", error.message);
  }
}

listNests();
