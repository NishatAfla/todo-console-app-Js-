import { User } from './db.js';
import { Op } from 'sequelize';

//registration

export async function userRegistration(name, email, password) {

    const existingUser = await User.findOne({
        where: { email }
    });

    if (existingUser) {
        console.log("Email already exists.");
        return;
    }

    await User.create({
        name,
        email,
        password
    });

    console.log("Registration successful!");
}
//login
export async function loginUser(email, password) {

    const user = await User.findOne({
        where: { email }
    });

    if (!user) {
        console.log("Invalid email or password.");
        return null;
    }

    if (user.password !== password) {
        console.log("Wrong credential.");
        return null;
    }

    console.log("Login successful!");

    return user;
}
//list user 
export async function listUsers() {
  const users = await User.findAll();
  console.log("All users:");
  console.log(users.map(u => u.toJSON()));
}

//update user 
export async function updateUser(id, updates) {
  const [updated] = await User.update(updates, {
    where: { id }
  });

  if (!updated) {
    console.log("User not found");
    return;
  }

  const user = await User.findByPk(id);
  console.log("Updated user:", user.toJSON());
}

//delete user
export async function deleteUser(id) {
  const deleted = await User.destroy({
    where: { id }
  });

  if (!deleted) {
    console.log("User not found");
    return;
  }

  console.log("User deleted");
}

//search user 
export async function searchUser(query) {
  const users = await User.findAll({
    where: {
      [Op.or]: [
        { firstName: { [Op.like]: `%${query}%` } },
        { lastName: { [Op.like]: `%${query}%` } },
        { email: { [Op.like]: `%${query}%` } },
        { phoneNumber: { [Op.like]: `%${query}%` } }
      ]
    }
  });

  console.log("Search results:");
  console.log(users.map(u => u.toJSON()));
}

