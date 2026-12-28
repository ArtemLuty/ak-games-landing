import Link from "next/link";
export default function NotFound() {
  return (
    <div className="legal">
      <h1>This page isn’t here.</h1>
      <p className="legal-lead">
        The address may have changed. Every project is on the work page.
      </p>
      <Link className="btn" href="/projects/">
        See all the work
      </Link>
    </div>
  );
}
