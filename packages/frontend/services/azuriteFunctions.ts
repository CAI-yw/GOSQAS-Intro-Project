interface FormData {
  name: string;
  date_of_birth: string;
  sex: string;
  address: string;
  phone_number: string;
}

export async function storeUserData(formData: FormData) {
  try {
    const blobName = `user-${Date.now()}`;
    const payload = {
      name: formData.name,
      date_of_birth: new Date(formData.date_of_birth),
      sex: formData.sex,
      address: formData.address,
      phone_number: parseInt(formData.phone_number, 10),
    };

    const response = await fetch("http://localhost:7071/api/store-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blobName, data: payload }),
    });

    if (!response.ok) throw new Error("Failed to store data");
    return { success: true };
  } catch (error) {
    console.error("Error storing data:", error);
    return { success: false, message: (error as Error).message };
  }
}

const BASE = process.env.NUXT_PUBLIC_API_BASE || "http://localhost:7071/api";

export interface UserRecordRaw {
  name: string;
  date_of_birth: string | Date;
  sex: string;
  address: string;
  phone_number: string | number;
  timestamp?: string | Date;
  updatedAt?: string | Date;
}

export interface UserRecord {
  name: string;
  date_of_birth: string;
  sex: string;
  address: string;
  phone_number: string;
  updatedAt?: string;
}

function normalizeRecord(r: UserRecordRaw): UserRecord {
  const dob =
    r.date_of_birth instanceof Date
      ? r.date_of_birth
      : new Date(r.date_of_birth);
  const updated = r.updatedAt
    ? new Date(r.updatedAt)
    : r.timestamp
    ? new Date(r.timestamp)
    : undefined;

  const fmt = (d: Date) =>
    isNaN(d as unknown as number) ? "" : d.toISOString();

  return {
    name: r.name ?? "",
    date_of_birth: isNaN(dob as unknown as number)
      ? String(r.date_of_birth ?? "")
      : fmt(dob).slice(0, 10),
    sex: r.sex ?? "",
    address: r.address ?? "",
    phone_number:
      typeof r.phone_number === "number"
        ? String(r.phone_number)
        : r.phone_number ?? "",
    updatedAt:
      updated && !isNaN(updated as unknown as number)
        ? fmt(updated)
        : undefined,
  };
}

export async function retrieveAllUsers(): Promise<UserRecord[]> {
  try {
    const res = await fetch(`${BASE}/get-all-users`, { method: "GET" });
    if (!res.ok) throw new Error(await res.text());
    const data: UserRecordRaw[] = await res.json();
    const arr = Array.isArray(data) ? data : [];
    return arr.map(normalizeRecord);
  } catch (error) {
    console.error("Error retrieving users:", error);
    throw error;
  }
}

/** retrieve user by name */
export async function retrieveUserByName(
  name: string
): Promise<UserRecord[] | UserRecord | null> {
  try {
    const url = name
      ? `${BASE}/get-user?name=${encodeURIComponent(name)}`
      : `${BASE}/get-user`;

    const res = await fetch(url, { method: "GET" });

    if (res.status === 404) return null;

    if (res.status === 204) return null;

    if (!res.ok) {
      throw new Error(await res.text().catch(() => String(res.status)));
    }

    let data: any = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }

    if (Array.isArray(data)) {
      return data.map(normalizeRecord);
    }
    if (!data) return null;
    return normalizeRecord(data as UserRecordRaw);
  } catch (error) {
    console.error("Error retrieving user:", error);
    throw error;
  }
}
