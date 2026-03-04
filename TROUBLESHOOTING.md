# Troubleshooting Guide - Diamond Bidding Mobile App

## ✅ Fixed Issues

### 1. ExpoLinking Error - FIXED ✅
**Error**: `Cannot find native module 'ExpoLinking'`

**Solution**: Installed `expo-linking` package
```bash
npx expo install expo-linking
```

### 2. Network Error - FIXED ✅
**Error**: `Network Error - Check IP Configuration: http://192.168.2.25:5000/api`

**Solution**: Updated IP address from `192.168.2.25` to `192.168.2.26`

## 🔧 How to Fix Network Issues

### Step 1: Find Your Computer's IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" under your active network adapter (Wi-Fi or Ethernet)

**Mac/Linux:**
```bash
ifconfig
```
Look for "inet" address

### Step 2: Update the Mobile App Configuration

Update the file: `mobile/.env`
```
EXPO_PUBLIC_API_URL=http://YOUR_IP_HERE:5000/api
```

Example:
```
EXPO_PUBLIC_API_URL=http://192.168.2.26:5000/api
```

### Step 3: Ensure Server is Running

1. Navigate to server directory:
```bash
cd server
```

2. Start the server:
```bash
npm start
```

3. Verify server is running on `0.0.0.0:5000` (listening on all network interfaces)

### Step 4: Check Firewall Settings

**Windows Firewall:**
1. Open Windows Defender Firewall
2. Click "Allow an app through firewall"
3. Ensure Node.js is allowed on Private networks

**Mac Firewall:**
1. System Preferences → Security & Privacy → Firewall
2. Click "Firewall Options"
3. Ensure Node is allowed

### Step 5: Verify Same Network

**IMPORTANT**: Your phone and computer MUST be on the same Wi-Fi network!

- Computer Wi-Fi: Check your Wi-Fi name
- Phone Wi-Fi: Must match computer's Wi-Fi

### Step 6: Restart Expo

After changing the .env file:
1. Stop Expo (Ctrl+C)
2. Clear cache: `npx expo start -c`
3. Scan QR code again with Expo Go

## 🚀 Quick Start Checklist

- [ ] Server is running (`cd server && npm start`)
- [ ] Server shows: "Listening on all network interfaces (0.0.0.0)"
- [ ] Computer and phone on same Wi-Fi
- [ ] `.env` file has correct IP address
- [ ] Firewall allows Node.js
- [ ] Expo restarted with cache cleared

## 📱 Testing the Connection

### Test 1: Check Server from Computer
Open browser and go to:
```
http://localhost:5000/api
```
Should show API response (not error)

### Test 2: Check Server from Phone
Open phone browser and go to:
```
http://YOUR_IP:5000/api
```
Example: `http://192.168.2.26:5000/api`

If this works, the mobile app should work too!

## 🔍 Common Issues

### Issue 1: "Network Error" in App
**Cause**: Wrong IP address or server not running
**Fix**: 
1. Check IP with `ipconfig`
2. Update `.env` file
3. Restart server and Expo

### Issue 2: "Connection Refused"
**Cause**: Firewall blocking connection
**Fix**: Allow Node.js through firewall

### Issue 3: "Timeout"
**Cause**: Different Wi-Fi networks
**Fix**: Connect phone and computer to same Wi-Fi

### Issue 4: IP Address Changed
**Cause**: Router assigned new IP (happens after restart)
**Fix**: 
1. Find new IP with `ipconfig`
2. Update `.env` file
3. Restart Expo

## 🛠️ Advanced Troubleshooting

### Check if Port 5000 is Open
**Windows:**
```powershell
Test-NetConnection -ComputerName YOUR_IP -Port 5000
```

**Mac/Linux:**
```bash
nc -zv YOUR_IP 5000
```

### Check Server Logs
Look for errors in server terminal:
- CORS errors → Check server CORS configuration
- Port in use → Kill process using port 5000
- Database errors → Check PostgreSQL connection

### Clear Expo Cache
```bash
npx expo start -c
```

### Reinstall Dependencies
```bash
cd mobile
rm -rf node_modules
npm install
```

## 📞 Still Having Issues?

1. **Check server logs** - Look for errors in server terminal
2. **Check Expo logs** - Look for errors in Expo terminal
3. **Check phone logs** - Shake phone → "Debug Remote JS" → Check browser console
4. **Restart everything**:
   - Stop server
   - Stop Expo
   - Close Expo Go app
   - Start server
   - Start Expo
   - Open Expo Go

## ✅ Current Configuration

**Server:**
- Port: 5000
- Host: 0.0.0.0 (all interfaces)
- URL: http://192.168.2.26:5000

**Mobile App:**
- API URL: http://192.168.2.26:5000/api
- Configured in: `mobile/.env`

**Network:**
- Computer IP: 192.168.2.26
- Server Port: 5000
- API Endpoint: /api

## 🎯 Next Steps

1. ✅ expo-linking installed
2. ✅ IP address updated to 192.168.2.26
3. ✅ Server verified running
4. 🔄 Restart Expo with: `npx expo start -c`
5. 📱 Scan QR code with Expo Go
6. 🎉 App should work now!

## 📝 Notes

- IP addresses can change when you restart your router or computer
- Always verify your IP address if the app stops working
- Keep server running while using the mobile app
- Use `npx expo start -c` to clear cache after config changes