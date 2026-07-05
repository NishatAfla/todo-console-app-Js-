import { User } from './db.js';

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