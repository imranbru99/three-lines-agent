"use client";

import { useActionState } from "react";
import type { FormState, PersonOption } from "@/lib/types";
import { login, register } from "@/server/auth-actions";
import { updateProfile } from "@/server/account-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveDay } from "@/server/day-actions";
import { savePost, saveUser } from "@/server/admin-actions";

const empty: FormState = { error: "" };

function ErrorLine({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="banner banner-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, action, pending] = useActionState(login, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <input type="hidden" name="next" value={nextPath} />
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <label className="field">
        <span>Name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Opening the desk…" : "Create a member desk"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <label className="field">
        <span>Name</span>
        <input name="name" required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required />
      </label>
      <label className="field">
        <span>Subject</span>
        <input name="subject" required />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required minLength={12} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send to the ledger"}
      </button>
    </form>
  );
}

export function DayForm({
  returnTo,
  people,
  defaultDay,
  initial,
}: {
  returnTo: "/days" | "/admin/days";
  people: PersonOption[] | null;
  defaultDay?: string;
  initial?: {
    id: string;
    userId: string;
    loggedOn: string;
    lineOne: string;
    lineTwo: string;
    lineThree: string;
  };
}) {
  const [state, action, pending] = useActionState(saveDay, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <input type="hidden" name="returnTo" value={returnTo} />
      {initial ? <input type="hidden" name="id" value={initial.id} /> : null}
      {people ? (
        <label className="field">
          <span>Member</span>
          <select name="userId" defaultValue={initial?.userId || people[0]?.id} required>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="field">
        <span>Day</span>
        <input name="loggedOn" type="date" defaultValue={initial?.loggedOn || defaultDay} required />
      </label>
      <label className="field">
        <span>Line 1</span>
        <input name="lineOne" defaultValue={initial?.lineOne} maxLength={240} />
      </label>
      <label className="field">
        <span>Line 2</span>
        <input name="lineTwo" defaultValue={initial?.lineTwo} maxLength={240} />
      </label>
      <label className="field">
        <span>Line 3</span>
        <input name="lineThree" defaultValue={initial?.lineThree} maxLength={240} />
      </label>
      <p className="muted small">A day is complete only when all three lines are non-empty after trimming.</p>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : initial ? "Save the three lines" : "Save the day"}
      </button>
    </form>
  );
}

export function ProfileForm({
  user,
}: {
  user: { name: string; email: string; phone: string; address: string };
}) {
  const [state, action, pending] = useActionState(updateProfile, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={user.name} required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" defaultValue={user.email} required />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={user.phone} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={user.address} />
      </label>
      <label className="field">
        <span>Current password, only if you are changing it</span>
        <input name="currentPassword" type="password" autoComplete="current-password" />
      </label>
      <label className="field">
        <span>New password</span>
        <input name="password" type="password" autoComplete="new-password" />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function UserForm({
  roles,
  actorIsAdmin,
  initial,
}: {
  roles: Array<{ id: string; name: string }>;
  actorIsAdmin: boolean;
  initial?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnCount: boolean;
  };
}) {
  const [state, action, pending] = useActionState(saveUser, empty);
  const memberRole = roles.find((role) => role.name === "USER");
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      {initial ? <input type="hidden" name="id" value={initial.id} /> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={initial?.name} required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" defaultValue={initial?.email} required />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={initial?.phone} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={initial?.address} />
      </label>
      {actorIsAdmin ? (
        <label className="field">
          <span>Role</span>
          <select name="roleId" defaultValue={initial?.roleId || memberRole?.id} required>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="roleId" value={initial?.roleId || memberRole?.id || ""} />
      )}
      {!actorIsAdmin ? <p className="muted small">Staff cannot edit roles. New accounts stay members.</p> : null}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={initial?.active ?? true} />
        <span>Active</span>
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnCount" defaultChecked={initial?.notifyOnCount ?? true} />
        <span>Notice when a week count is filed</span>
      </label>
      <label className="field">
        <span>{initial ? "Replacement password" : "Password"}</span>
        <input name="password" type="password" autoComplete="new-password" required={!initial} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : initial ? "Save account" : "Create account"}
      </button>
    </form>
  );
}

export function BlogForm({
  initial,
}: {
  initial?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    authorName: string;
    published: boolean;
  };
}) {
  const [state, action, pending] = useActionState(savePost, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      {initial ? <input type="hidden" name="id" value={initial.id} /> : null}
      <label className="field">
        <span>Title</span>
        <input name="title" defaultValue={initial?.title} required />
      </label>
      <label className="field">
        <span>Slug</span>
        <input name="slug" defaultValue={initial?.slug} />
      </label>
      <label className="field">
        <span>Author</span>
        <input name="authorName" defaultValue={initial?.authorName} />
      </label>
      <label className="field">
        <span>Excerpt</span>
        <textarea name="excerpt" defaultValue={initial?.excerpt} required />
      </label>
      <label className="field">
        <span>Article</span>
        <textarea name="content" defaultValue={initial?.content} required style={{ minHeight: "16rem" }} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={initial?.published ?? false} />
        <span>Published</span>
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
