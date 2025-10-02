import connectDB from './mongodb';
import Admin from './models/Admin';
import { config } from './config';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export interface SimpleUser {
  id: string;
  email: string;
  name: string;
}

export async function authenticateAdmin(email: string, password: string): Promise<SimpleUser | null> {
  try {
    await connectDB();
    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });

    if (!admin) {
      // Fallback: allow configured admin credentials even if DB is empty/not seeded
      if (
        email.toLowerCase() === config.admin.email.toLowerCase() &&
        password === config.admin.password
      ) {
        return {
          id: 'config-admin',
          email: config.admin.email,
          name: config.admin.name,
        };
      }
      return null;
    }

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      return null;
    }

    return {
      id: admin._id.toString(),
      email: admin.email,
      name: admin.name,
    };
  } catch (error) {
    console.error('Auth error:', error);
    return null;
  }
}

export async function getCurrentUser(): Promise<SimpleUser | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('admin-user');
    
    if (!userCookie) {
      return null;
    }

    return JSON.parse(userCookie.value);
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

export async function requireAuth(): Promise<SimpleUser> {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/admin/login');
  }
  
  return user;
}

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete('admin-user');
  redirect('/admin/login');
}

