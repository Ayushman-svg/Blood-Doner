import { BLOOD_GROUPS } from "../utils/bloodGroups";

export const fetchDonors = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();

  const groupsOnly = BLOOD_GROUPS.slice(1);

  return data.map((user) => ({
    id: user.id,
    name: user.name,
    city: user.address.city,
    bloodGroup: groupsOnly[user.id % groupsOnly.length],
    available: Math.random() > 0.35,
  }));
};