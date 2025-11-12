async function fetchData(): Promise<MyDataType> {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: MyDataType = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}

interface MyDataType {
  id: number,
  name: string,
  type: string,
	eancode: string,
	amount: number,
	price: number,
	totalvalue: number,
	available: boolean,
	createdAt: Date,
	updatedAt: Date,
	deletedAt: Date
}

export default function Product() {
  fetch('http://localhost:8080/api/products')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error))
}