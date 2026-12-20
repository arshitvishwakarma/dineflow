# DineFlow

## Project title
**DineFlow: QR-Based Digital Menu and Order Management System for Cafes and Canteens**

## Problem statement
Cafes, canteens and small food outlets still depend on printed menus, verbal orders and handwritten slips. At peak hours this creates long queues, missed or wrongly noted orders, extra staff effort, and no proper record of sales. Updating a printed menu is slow and costly, and when a dish runs out, customers only find out after ordering. Most existing food-ordering platforms are expensive, take commission, or are too complex for small owners.

There is a need for a simple, low-cost web system where a customer can scan a QR code, view the live menu of that venue, place an order, and the staff receive it instantly, while the owner manages the menu and keeps orders in a downloadable record.

## Objectives
- Let a customer scan a QR, see the venue name and live menu, and place an order without installing an app.
- Give every customer an order number and coupon number, and show live order status.
- Let each owner sign up, log in securely and manage only their own cafe.
- Let the owner build the menu quickly by uploading a photo or PDF of the existing menu card (OCR, no paid API).
- Let the owner turn dishes and the cafe on/off, publish the menu and download the cafe QR.
- Store all orders and allow download as an Excel sheet.

## Tech stack
HTML, CSS, JavaScript (frontend) | Firebase Authentication, Cloud Firestore (backend) | Tesseract.js and PDF.js (menu OCR) | SheetJS (Excel export) | QRCode.js (QR generation)

## Modules
1. Landing page 2. Owner signup/login 3. Admin panel (orders, menu, OCR import, publish + QR, settings) 4. Customer ordering page 5. Excel export

## Future scope
Online payments (UPI), table-wise ordering, order-ready notifications, sales analytics, multiple staff logins, multi-language menus.
