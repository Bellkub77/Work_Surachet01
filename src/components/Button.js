export default function Button({ children }) {
  const styles =
    "rounded-full bg-brand-600 px-5 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700";

  return <button className={styles}>{children}</button>;
}
