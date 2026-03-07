const SupportContactsCard = ({ contacts }) => {
  return (
    <article className="holo-card h-full p-4">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Support Contacts</h3>
      <ul className="mt-4 space-y-3 text-[14px] text-leaf-100">
        {contacts.map((contact) => (
          <li key={contact.label} className="rounded-md border border-leaf-300/35 bg-[#052442]/85 px-3 py-2">
            <p className="text-[14px] uppercase tracking-[0.1em] text-leaf-200">{contact.label}</p>
            <p className="mt-0.5 text-[14px] font-semibold text-white">{contact.value}</p>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default SupportContactsCard;
