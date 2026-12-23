'use server';

import { ObjectId } from 'mongodb';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { leads } from '@/lib/db';
import { tooMany } from '@/lib/rate-limit';
import { passwordFits, signedIn, signIn, signOut } from '@/lib/session';

export async function open(form: FormData) {
  if (tooMany('sign-in', await headers(), 8, 15)) redirect('/leads?wait=1');
  if (!passwordFits(String(form.get('password') ?? ''))) redirect('/leads?wrong=1');
  await signIn();
  redirect('/leads');
}

export async function close() {
  await signOut();
  redirect('/leads');
}

export async function markContacted(form: FormData) {
  if (!(await signedIn())) redirect('/leads');
  await (await leads()).updateOne({ _id: new ObjectId(String(form.get('id'))) }, { $set: { contacted: form.get('to') === 'yes' } });
  revalidatePath('/leads');
}

export async function remove(form: FormData) {
  if (!(await signedIn())) redirect('/leads');
  await (await leads()).deleteOne({ _id: new ObjectId(String(form.get('id'))) });
  revalidatePath('/leads');
}
