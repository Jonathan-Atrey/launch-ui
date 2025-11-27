import Image from "next/image";

const AccelerateMe = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props} style={{ border: 'none' }}>
    <Image
      src="/accelerateme.png"
      alt="Accelerate Me"
      width={200}
      height={72}
      className="h-auto w-full border-0"
      style={{ border: 'none' }}
    />
  </div>
);
export default AccelerateMe;

