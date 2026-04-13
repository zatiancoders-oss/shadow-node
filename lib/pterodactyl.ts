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

export async function createPterodactylUser(email: string, username: string, password?: string) {
  const bodyData: any = {
    email,
    username,
    first_name: username,
    last_name: "Customer",
  };
  if (password) {
    bodyData.password = password;
  }

  const response = await fetch(`${PTERO_URL}/api/application/users`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify(bodyData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const detail = errorData.errors?.[0]?.detail || response.statusText;
    throw new Error(`Pterodactyl: ${detail}`);
  }

  const data = await response.json();
  return data.attributes;
}

export async function getAllPterodactylUsers() {
  const response = await fetch(`${PTERO_URL}/api/application/users`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });

  if (!response.ok) return [];
  const data = await response.json();
  return data.data?.map((u: any) => u.attributes) || [];
}

export async function getAllPterodactylServers() {
  const response = await fetch(`${PTERO_URL}/api/application/servers`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });

  if (!response.ok) return [];
  const data = await response.json();
  return data.data?.map((s: any) => s.attributes) || [];
}

export async function updatePterodactylServerBuild(serverId: number, limits: { memory: number; swap: number; disk: number; io: number; cpu: number }, feature_limits: { databases: number; backups: number; allocations: number }, allocation_id?: number) {
  const body: any = {
    allocation: allocation_id, // Need original allocation or omit if not required
    limits,
    feature_limits
  };

  // Pterodactyl requires the current allocation id, so we should fetch the server first to get it
  const serverRes = await fetch(`${PTERO_URL}/api/application/servers/${serverId}`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  if (!serverRes.ok) throw new Error("Failed to fetch server details for update.");
  const serverData = await serverRes.json();
  body.allocation = serverData.attributes.allocation;

  const response = await fetch(`${PTERO_URL}/api/application/servers/${serverId}/build`, {
    method: "PATCH",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.errors?.[0]?.detail || "Failed to update server build");
  }

  return response.json();
}

export async function suspendPterodactylServer(serverId: number) {
  const res = await fetch(`${PTERO_URL}/api/application/servers/${serverId}/suspend`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  if (!res.ok) throw new Error("Failed to suspend server");
  return true;
}

export async function unsuspendPterodactylServer(serverId: number) {
  const res = await fetch(`${PTERO_URL}/api/application/servers/${serverId}/unsuspend`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  if (!res.ok) throw new Error("Failed to unsuspend server");
  return true;
}

export async function deletePterodactylServer(serverId: number) {
  const res = await fetch(`${PTERO_URL}/api/application/servers/${serverId}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  if (!res.ok) throw new Error("Failed to delete server");
  return true;
}

export async function getPterodactylUser(userId: number) {
  const response = await fetch(`${PTERO_URL}/api/application/users/${userId}`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data.attributes;
}

export async function updatePterodactylUser(userId: number, data: { email?: string; username?: string; first_name?: string; last_name?: string; password?: string }) {
  const currentUser = await getPterodactylUser(userId);
  if (!currentUser) throw new Error("User not found on Pterodactyl");

  const bodyData = {
    email: data.email || currentUser.email,
    username: data.username || currentUser.username,
    first_name: data.first_name || currentUser.first_name,
    last_name: data.last_name || currentUser.last_name,
    password: data.password || undefined,
  };

  const response = await fetch(`${PTERO_URL}/api/application/users/${userId}`, {
    method: "PATCH",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify(bodyData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const detail = errorData.errors?.[0]?.detail || response.statusText;
    throw new Error(`Pterodactyl Update: ${detail}`);
  }

  return (await response.json()).attributes;
}
