# Page snapshot

```yaml
- generic [ref=e2]:
  - article
  - generic [ref=e3]:
    - img [ref=e5]
    - generic [ref=e38]:
      - heading "Log In" [level=2] [ref=e41]
      - generic [ref=e43]:
        - generic [ref=e44]:
          - generic [ref=e47]:
            - generic "Email" [ref=e49]: "* Email"
            - textbox "* Email" [ref=e53]:
              - /placeholder: Enter your registered email
              - text: scamper.admin@yopmail.com
          - generic [ref=e56]:
            - generic "Password" [ref=e58]: "* Password"
            - generic [ref=e62]:
              - textbox "* Password" [active] [ref=e63]:
                - /placeholder: Enter your password
                - text: Admin@123
              - img "eye-invisible" [ref=e65] [cursor=pointer]:
                - img [ref=e66]
          - generic [ref=e69]: Forgot Password?
        - button "Login" [ref=e71] [cursor=pointer]:
          - generic [ref=e72]: Login
```