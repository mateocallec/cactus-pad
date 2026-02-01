# Cactus Pad WebSocket API Documentation

## Event: `getPadMeta`

**Description:** Retrieve pad metadata.

**Request:**

```json
{
  "event": "getPadMeta",
  "slug": "my-pad"
}
```

### Encrypted Pads

If the pad is encrypted, the server will respond with:

```json
{
  "code": 100
}
```

The frontend should then prompt the user for a password. The password is stored in session storage and included in future requests:

```json
{
  "event": "getPadMeta",
  "slug": "my-pad",
  "password": "my-password"
}
```

#### Incorrect Password

If the password is incorrect, the server responds with:

```json
{
  "code": 101
}
```

### Pad Metadata for Authorized Users

If the user is authorized, the server responds with:

```json
{
  "id": "abc1-def2-ghi3-klm4",
  "slug": "my-pad",
  "content": "Pad content",
  "created_at": 12345678,
  "updated_at": 12345678,
  "expires_at": 12345678
}
```

---

## Event: `updatePad`

**Description:** Update pad content or change pad password.

**Request:**

```json
{
  "event": "updatePad",
  "slug": "my-pad",
  "content": "Pad content",
  "new_password": "Optional, only if the user wants to change the password. To remove the password, simply add this parameter but leave the string blank."
}
```

- For encrypted pads, the frontend automatically adds the `password` parameter to the request.
- This event is sent on every keypress or when the user changes the pad password.
- If the password is modified, the backend disconnects all connected WebSocket clients.
- The client updating the password also updates session storage.
- Note that only a-z, A-Z, 0-9, - and \_ characters are supported in the slug. Also add a /privacy and /terms page.

### Errors

If the pad is encrypted and the password is incorrect, or an unknown error occurs (for this specific situation, the server will not explain what the problem is):

```json
{
  "code": 200
}
```

The frontend should display a notification indicating that the save failed (likely due to another user changing the password).

### Broadcast to Other Clients

All other clients connected to the pad receive:

```json
{
  "event": "padUpdated",
  "id": "abc1-def2-ghi3-klm4",
  "slug": "my-pad",
  "content": "Pad content", // always encrypted if protected
  "created_at": 12345678,
  "updated_at": 12345678,
  "expires_at": 12345678
}
```

---

## Session Storage: `cactus_keys`

Session storage structure:

```json
[
  {
    "id": "abc1-def2-ghi3-klm4",
    "slug": "my-pad",
    "password": "Present only if a password is required"
  }
]
```

- If the frontend detects that an entry in `cactus_keys` is outdated (wrong password, missing password while the backend now requires it, etc.), it should delete the entry.

---

## Status Codes

| Status code | Description                             |
| ----------- | --------------------------------------- |
| 0           | Pad retrieved successfully              |
| 1           | Pad updated successfully                |
| 100         | Unauthorized access (password required) |
| 101         | Incorrect password                      |
| 200         | Unknown error                           |
| 300         | Critical error (server, database, etc.) |
