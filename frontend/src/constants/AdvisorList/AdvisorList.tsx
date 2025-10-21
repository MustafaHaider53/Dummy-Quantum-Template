interface Advisor {
  name: string;
  email: string;
  image: string;
  permissions: {
    edit: boolean;
    view: boolean;
    remove: boolean;
  };
}

export const advisors: Advisor[] = [
  {
    name: "Sarar Kane",
    email: "sarar-kane@gmail.com",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    permissions: {
      edit: true,
      view: false,
      remove: false,
    },
  },
  {
    name: "Alex Doe",
    email: "alex-joe@gmail.com",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    permissions: {
      edit: false,
      view: false,
      remove: false,
    },
  },
];
