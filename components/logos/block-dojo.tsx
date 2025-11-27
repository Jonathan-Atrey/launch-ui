import Image from "next/image";

const BlockDojo = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props} style={{ border: 'none' }}>
    <Image
      src="/blockdojo.svg"
      alt="Block Dojo"
      width={200}
      height={72}
      className="h-auto w-full border-0"
      style={{ border: 'none' }}
    />
  </div>
);
export default BlockDojo;

