"use client";

import { Button } from "@/components/ui/button";

export function AppleSignInButton() {
  return (
    <Button variant="secondary" className="w-full gap-x-3" disabled>
      <img
        alt="Apple logo"
        className="w-5 h-5 dark:invert"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB60ufQuEeliEFLI8OzRpjWiJg4QEn5to1qhbw0-oZ8va3CECAUmCI6avQDa5Wn1SpAonVcReaL6gGVJT9HTW1diLJsu051DSB1Ki-ZUK95WayJYPm1CJoyWQXULxDX5iJAwd43y7gC_jnfawxA_fkmuE7wrjeWLFa1_uMiiTr8F3QDPwfrdjwuD0kkWDxc9YH0VmE9IMA4EKzi2A8rlvn84SH0rk3LCzjyCIPyYa1-Xa8jH4r2N_BvuG0XQVbCMKfsztVbGXg0yg"
      />
      <span className="truncate">Continue with Apple</span>
    </Button>
  );
}



