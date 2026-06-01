# میری سائٹ - ویڈیو ویب سائٹ

## 🎥 اپنی ویڈیوز شامل کریں

### **آپشن 1: اپنی ویڈیوز استعمال کریں (بہترین)**

1. **`videos/` فولڈر میں اپنی ویڈیو فائلیں رکھیں**
   - MP4 فارمیٹ بہترین ہے (مثال: `video1.mp4`)

2. **`index.html` کھولیں اور یہ کوڈ لکھیں:**

```html
<div class="video-card">
  <div class="video-wrapper">
    <video controls width="100%" poster="images/cover.jpg">
      <source src="videos/video1.mp4" type="video/mp4">
      آپ کا براؤزر ویڈیو ٹیگ کو سپورٹ نہیں کرتا۔
    </video>
  </div>
  <h3>اپنا ویڈیو کا ٹائٹل</h3>
  <p>اپنی ویڈیو کی تفصیل</p>
</div>
```

### **آپشن 2: یوٹیوب سے ویڈیوز لنک کریں**

یوٹیوب ویڈیو کو اپنی سائٹ میں شامل کریں:

```html
<div class="video-card">
  <div class="video-wrapper">
    <iframe width="100%" height="300" 
      src="https://www.youtube.com/embed/VIDEO_ID_HERE" 
      frameborder="0" allowfullscreen></iframe>
  </div>
  <h3>یوٹیوب سے ویڈیو</h3>
  <p>آپ کی ویڈیو کی تفصیل</p>
</div>
```

## 📁 فولڈر کی ترتیب:

```
leonardo book/
├── index.html          ✅ مین ویب سائٹ
├── styles.css          ✅ ڈیزائن
├── script.js           ✅ کام کرنے والا کوڈ
├── README.md           📝 یہ فائل
├── videos/             📹 اپنی ویڈیوز یہاں رکھیں
└── images/             🖼️ اپنی تصویریں یہاں رکھیں
```

## 🚀 سائٹ کھولنے کا طریقہ:

1. **`index.html` فائل پر دوہری کلک کریں**
2. یا **براؤزر میں ڈریگ و ڈراپ** کریں

## 📱 خصوصیات:

✅ موبائل فرینڈلی  
✅ سموتھ نیویگیشن  
✅ رابطہ فارم  
✅ شاندار ڈیزائن  
✅ جواب دہ لیآؤٹ  

---

**نوٹ:** یوٹیوب کی ویڈیوز کے لیے URL میں صرف ویڈیو ID ڈالیں۔  
مثال: `https://www.youtube.com/watch?v=dQw4w9WgXcQ` میں صرف `dQw4w9WgXcQ` استعمال کریں۔
