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
