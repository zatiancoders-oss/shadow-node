const PTERO_URL = "https://panel.shadownode.fun";
const PTERO_KEY = "ptla_tZzIZWHXgJLnPrYx4SUNGL7T9XFBd9czwVZKLDyyt4y";

async function getEggDetails() {
  try {
    const response = await fetch(`${PTERO_URL}/api/application/nests/1/eggs/3?include=variables`, {
      headers: {
        'Authorization': `Bearer ${PTERO_KEY}`,
        'Accept': 'application/json',
      }
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`Failed to fetch egg: ${err}`);
    }

    const data = await response.json();
    console.log(`Egg: ${data.attributes.name}`);
    console.log(`Startup: ${data.attributes.startup}`);
    
    if (data.attributes.relationships && data.attributes.relationships.variables) {
        console.log("\nVariables:");
        for (const v of data.attributes.relationships.variables.data) {
            console.log(`- ${v.attributes.name} (Env: ${v.attributes.env_variable})`);
            console.log(`  Default: ${v.attributes.default_value}`);
            console.log(`  Rules: ${v.attributes.rules}`);
        }
    }
  } catch (error) {
    console.error("Error fetching data:", error.message);
  }
}

getEggDetails();
