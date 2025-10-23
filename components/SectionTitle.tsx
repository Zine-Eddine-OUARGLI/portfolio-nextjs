type Props = {
  title: string,
};

export default function SectionTitle({ title }: Props) {
  return (
    <h2 className="text-3xl font-semibold mb-4 border-b-2 border-blue-500 inline-block">
      {title}
    </h2>
  );
}
