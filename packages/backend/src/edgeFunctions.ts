// Set up Azurite with blob or nosql table
// storage (your choice), as well as edge functions to store and retrieve data.

// Reference: https://medium.com/@nischay_sharma/step-by-step-guide-on-how-to-set-up-azurite-locally-102332fc2ec
// https://www.sqlservercentral.com/articles/how-to-use-the-azure-emulator-to-create-blob-containers-queues-and-tables
// https://learn.microsoft.com/en-us/javascript/api/%40azure/storage-blob/?view=azure-node-latest#functions

import {
  StorageSharedKeyCredential,
  BlobServiceClient,
  ContainerClient,
} from "@azure/storage-blob";

const accountName = process.env["AZURE_STORAGE_ACCOUNT_NAME"];
const accountKey = process.env["AZURE_STORAGE_ACCOUNT_KEY"];

if (!accountName || !accountKey) {
  throw new Error(
    "AZURE_STORAGE_ACCOUNT_NAME or AZURE_STORAGE_ACCOUNT_KEY is not set."
  );
}

const baseUrl =
  accountName === "devstoreaccount1"
    ? `http://127.0.0.1:10000/devstoreaccount1`
    : `https://${accountName}.blob.core.windows.net`;

const sharedKeyCredential = new StorageSharedKeyCredential(
  accountName,
  accountKey
);
const containerName = "profile";
const containerClient = new ContainerClient(
  `${baseUrl}/profile`,
  sharedKeyCredential
);

// Function to store data in Azure Blob Storage
export async function storeData(
  blobName: string,
  data: {
    name: string;
    date_of_birth: Date;
    sex: string;
    address: string;
    phone_number: number;
  }
): Promise<void> {
  try {
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const jsonData = JSON.stringify(data);
    await blockBlobClient.upload(jsonData, jsonData.length);
    console.log(`Data stored successfully in blob: ${blobName}`);
  } catch (error) {
    console.error("Error storing data:", error);
  }
}
