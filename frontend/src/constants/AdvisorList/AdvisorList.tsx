interface Advisor {
  name: string;
  email: string;
  image: string;
  permissions: {
    edit: boolean;
  };
}

export const advisors: Advisor[] = [
  {
    name: "Sarar Kane",
    email: "sarar-kane@gmail.com",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    permissions: {
      edit: true,
    },
  },
  {
    name: "Alex Doe",
    email: "alex-joe@gmail.com",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    permissions: {
      edit: false,
    },
  },
  {
    name: "Sarar",
    email: "sarar-kane@gmail.com",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    permissions: {
      edit: false,
    },
  },
  {
    name: "Alex Tim",
    email: "alex-joe@gmail.com",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    permissions: {
      edit: true,
    },
  },
];
