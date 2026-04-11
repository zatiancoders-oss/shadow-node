const PTERO_URL = process.env.PTERODACTYL_URL?.replace(/\/$/, "");
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

export interface PterodactylServerOptions {
  name: string;
  user_id: number;
  egg_id: number;
  nest_id: number;
  location_id: number;
  limits: {
    memory: number;
    swap: number;
    disk: number;
    io: number;
    cpu: number;
  };
  feature_limits: {
    databases: number;
    backups: number;
    allocations: number;
  };
  docker_image?: string;
  startup?: string;
  environment?: Record<string, string | number>;
}

export async function createPterodactylServer(options: PterodactylServerOptions) {
  if (!PTERO_URL || !PTERO_API_KEY) {
    throw new Error("Pterodactyl environment variables not configured.");
  }

  const response = await fetch(`${PTERO_URL}/api/application/servers`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify({
      name: options.name,
      user: options.user_id,
      egg: options.egg_id,
      nest: options.nest_id,
      docker_image: options.docker_image || "ghcr.io/pterodactyl/yolks:java_17",
      startup: options.startup || "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
      environment: options.environment || {
        SERVER_JARFILE: "server.jar",
        MINECRAFT_VERSION: "latest",
      },
      limits: options.limits,
      feature_limits: options.feature_limits,
      deploy: {
        locations: [options.location_id],
        dedicated_ip: false,
        port_range: [],
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("Pterodactyl API Error:", errorData);
    throw new Error(errorData.errors?.[0]?.detail || "Failed to create server on Pterodactyl.");
  }

  return response.json();
}

export async function getPterodactylUserByEmail(email: string) {
  const response = await fetch(`${PTERO_URL}/api/application/users?filter[email]=${email}`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data.data?.[0]?.attributes || null;
}

export async function createPterodactylUser(email: string, username: string) {
  const response = await fetch(`${PTERO_URL}/api/application/users`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify({
      email,
      username,
      first_name: username,
      last_name: "Customer",
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const detail = errorData.errors?.[0]?.detail || response.statusText;
    throw new Error(`Pterodactyl: ${detail}`);
  }

  const data = await response.json();
  return data.attributes;
}
