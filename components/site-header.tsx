"use client";

import React from "react";

export function SiteHeader() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            header { border-bottom: 3px solid #e2e2e2; padding: 15px 5%; background-color: #ffffff; }
            .header-container { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px; }
            .logo-area { display: flex; align-items: center; gap: 20px; }
            .logo-img { height: 38px; width: auto; display: block; }
            .contact-info { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #333333; }
            .contact-item { display: flex; align-items: center; gap: 6px; text-decoration: none; color: #333333; }
            .contact-item:hover { text-decoration: underline; }
            .login-title { font-size: 24px; color: #666666; font-weight: normal; margin-left: auto; }
            @media (max-width: 768px) { .header-container { flex-direction: column; align-items: flex-start; } .login-title { margin-left: 0; width: 100%; border-top: 1px solid #eeeeee; padding-top: 10px; } .contact-info { font-size: 12px; } }
          `,
        }}
      />
      <header>
        <div className="header-container">
          <div className="logo-area">
            <img
              className="logo-img"
              src="/Screenshot 2026-07-15 113430.png"
              alt="Flex Logo"
            />
            <div className="contact-info">
              <a href="tel:8883457990" className="contact-item">
                📞 888-345-7990
              </a>
              <a
                href="mailto:service@myflexaccount.com"
                className="contact-item"
              >
                ✉️ service@myflexaccount.com
              </a>
            </div>
          </div>
          <div className="login-title">Login</div>
        </div>
      </header>
    </>
  );
}
