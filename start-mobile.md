# 🚀 Quick Start Guide

## Before You Start

### 1. Start the Backend Server
```bash
cd server
npm start
```

Wait for: `Server running on port 5000`

### 2. Verify Your IP Address
```bash
ipconfig
```

Current IP: **192.168.2.26**

If different, update `mobile/.env`:
```
EXPO_PUBLIC_API_URL=http://YOUR_NEW_IP:5000/api
```

### 3. Start the Mobile App
```bash
cd mobile
npx expo start -c
```

The `-c` flag clears the cache (important after config changes)

### 4. Open on Your Phone
1. Install **Expo Go** app from Play Store/App Store
2. Scan the QR code shown in terminal
3. Wait for app to load

## ✅ Checklist

- [ ] Server running on port 5000
- [ ] Phone and computer on same Wi-Fi
- [ ] IP address in `.env` is correct
- [ ] Expo started with `-c` flag
- [ ] Expo Go app installed on phone

## 🎯 Test Login

**Admin Account:**
- Email: admin@example.com
- Password: admin123

**User Account:**
- Email: user@example.com  
- Password: user123

## 🔧 If It Doesn't Work

1. Check `TROUBLESHOOTING.md`
2. Verify server is running
3. Check IP address matches
4. Restart Expo with cache clear
5. Check firewall settings

## 📱 Current Configuration

- **Server**: http://192.168.2.26:5000
- **API**: http://192.168.2.26:5000/api
- **Mobile**: Configured to use above API

Everything is ready! Just follow the steps above. 🎉