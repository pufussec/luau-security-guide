# Release checklist

Copy it into an issue or a pull request.

**Secrets**

- [ ] No webhook, token, cookie or API key in anything players download
- [ ] None in comments or in old commits either
- [ ] Requests to third parties go through a server you control

**Server**

- [ ] Every remote checks type, range, permission and rate
- [ ] Prices, rewards and damage come from the server
- [ ] `NaN`, negative numbers and huge strings were tried on purpose

**Licensing**

- [ ] The premium code isn't in the free version
- [ ] A revoked key stops working without a new release
- [ ] A buyer can reset their device without waiting for you
- [ ] The error message says what to do next

**Release**

- [ ] You tested the exact file that you are publishing
- [ ] It runs well on the weakest device you support
- [ ] You know how to go back to the previous version
- [ ] The readable source is backed up somewhere private
