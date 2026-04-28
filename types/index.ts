export type Listing = {
  id: string;
  name: string;
  email: string;
  title: string;
  description: string;
  skills: string;
  location: string;
  website: string;
  created_at: string;
};

export type SubmitFormData = {
  name: string;
  email: string;
  title: string;
  description: string;
  skills: string;
  location: string;
  website: string;
};

export type ActionResult<T> = {
  data: T | null;
  error: string | null;
};
