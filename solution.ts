const formatValue = (
  input: string | number | boolean
): string | number | boolean => {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else {
    return !input;
  }
};


const getLength = (input: string | any[]): number => {
  if (typeof input === "string") {
    return input.length;
  } else if (Array.isArray(input)) {
    return input.length;
  }
  return 0;
};


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}


type Review = {
  title: string;
  rating: number;
};

const filterByRating = (items: Review[]): Review[] => {
  return items.filter((item) => item.rating >= 4);
};



type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (users: User[]): User[] => {
  return users.filter((user) => user.isActive);
};


interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (book: Book): void => {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
};


type Arr = (number | string)[];

const getUniqueValues = (arr1: Arr, arr2: Arr): Arr => {
  const combined = [...arr1, ...arr2];
  const result: Arr = [];

  for (let i = 0; i < combined.length; i++) {
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (result[j] === combined[i]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result.push(combined[i]!);
    }
  }

  return result;
};


type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Product[]): number => {
  return products
    .map((product) => {
      let total = product.price * product.quantity;
      if (product.discount !== undefined) {
        total -= (total * product.discount) / 100;
      }
      return total;
    })
    .reduce((sum, value) => sum + value, 0);
};
