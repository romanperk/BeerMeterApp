// Item interface matching backend
export interface IItem {
  itemId: string;
  listId: string;
  name?: string | null;
  type?: string | null;
  size?: string | null;
  amount?: number | null;
  price?: string | null;
}

// List interface matching backend
export interface IList {
  listId: string | null;
  place?: string | null;
  type?: string | null;
  createdAt?: string | null;
  userId?: string | null;
}

// User interface matching backend
export interface IUser {
  userId: string | null;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  createdAt?: string | null;
  favDrink?: string | null;
  isNewUser?: boolean;
}

// Friend interface
export interface Friend extends IUser {
  totalLists: number;
  status: 'online' | 'offline';
}

// Auth interfaces
export interface IEmailLayout {
  email: string;
  password: string;
}

export interface SetUpProfileFormProps {
  firstName: string;
  lastName: string;
  favDrink: string;
}

export interface SetUpListFormProps {
  place: string;
  type: string;
}

export interface CreateItemFormProps {
  type: string;
  name: string;
  size?: number;
  amount: number;
  price: string;
}
