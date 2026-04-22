async function testPtero() {
    const url = "https://panel.shadownode.fun";
    const key = "ptla_HZ6F7rxAtFLC4ZHNxH4XvhBAPjjECjSY492rVgYJPLp";

    try {
        console.log(`Testing connection to ${url}...`);
        const response = await fetch(`${url}/api/application/users`, {
            headers: {
                'Authorization': `Bearer ${key}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const data = await response.json();
            console.log('API Key is working! Successfully fetched users.');
            console.log(`Total users found: ${data.meta.pagination.total}`);
        } else {
            console.error('API Key check failed!');
            console.error(`Status: ${response.status}`);
            const errorText = await response.text();
            console.error(`Response: ${errorText}`);
        }
    } catch (error) {
        console.error('API Key check failed!');
        console.error(`Error: ${error.message}`);
    }
}

testPtero();
