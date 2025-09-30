# Florida Senate Bill 700 – Geo Redirect Example

[![](https://aaf1a18515da0e792f78-c27fdabe952dfc357fe25ebf5c8897ee.ssl.cf5.rackcdn.com/1874/4site-logo-white-background.png?v=1759260615000)](http://www.4sitestudios.com/engaging-networks/)

---

## Why this repo exists

Totally hear the concern. We felt the same after Hani’s note and wanted to put something together quickly that others could use or riff on. We built a lightweight client-side geo redirect that uses Cloudflare’s own trace on standard Engaging Networks (EN) pages.  

This is not legal advice, just sharing. Happy to compare notes or collab if anyone else is interested.

---

## What the code does

- Calls same-origin `GET /cdn-cgi/trace` to read the visitor’s country  
- If the country is in your block list (`CN`, `RU`, `IR`, `KP`, `CU`, `VE`, `SY`), it redirects to a URL you choose  
- You can tweak the block list and redirect URL by editing the snippet  
- Add `?mode=DEMO` in the URL to enable console logs in the browser’s console  

If you visit from one of the listed countries, you’ll be redirected to [google.com](https://www.google.com) in the example.

---

## Why we chose this approach

- EN pages are already behind Cloudflare, so the trace endpoint is available by default  
- No third-party libraries or server changes required  
- Small footprint, respects CSP since it is same-origin  
- It currently **fails open** if the trace call errors or times out. If your policy requires **fail closed**, you can invert that.  

---

## How to add it in Engaging Networks

1. Paste the script into your Page Templates  
2. Set your `REDIRECT_URL` and the ISO country codes you plan to redirect  
3. Test with a VPN  

---

## Code and Example

- **Code:** [RAW Code Link](https://github.com/4site-interactive-studios/en-florida-senate-bill-700/blob/main/redirect.js)  
- **Example Page:** [EN Sandbox Demo](https://ca-sandbox.engagingnetworks.io/page/178851/action/1?mode=DEMO)  

---

## Reference

Inspired by this [EN Community Forum post](https://community.engagingnetworks.net/community-discussions-1byyzud9/post/florida-senate-bill-compliance-oFM3lq9C9wZSacC).  

Florida Senate Bill 700 ([REF](http://www.engagingnetworks.net/florida-senate-bill-700)) requires restrictions on access from certain countries. This snippet is one way to support compliance.  

---

**Made with ❤️ by your EN Experts, [4Site Studios](https://www.4sitestudios.com/engaging-networks/)**  
