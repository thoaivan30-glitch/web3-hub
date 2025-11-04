"use client";

import Image from "next/image";

const BannerBottom = () => {
    return (
        <section className="relative z-10 w-screen mt-auto">
            <Image
                src="/image/sign-up/section-1.jpg"
                alt="Section 3"
                width={1920}
                height={400}
                className="w-full h-auto object-cover"
                priority={false}
            />
        </section>
    );
};

export default BannerBottom;
