import Image from "next/image";

const GoogleCloud = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props} style={{ border: 'none' }}>
    <Image
      src="/googlecloud.png"
      alt="Google Cloud"
      width={200}
      height={72}
      className="h-auto w-full border-0"
      style={{ border: 'none' }}
    />
  </div>
);
export default GoogleCloud;

