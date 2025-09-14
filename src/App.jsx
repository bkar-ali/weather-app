/*

Todo
ميزة البحث عن مدينة. 

TODO
تحديد الموقع تلقائيًا باستخدام Geolocation API في المتصفح.

TODO
التخزين المحلي (localStorage) لتخزين آخر مدينة بحثت عنها

? Library USED
? --> Tailwind
? --> Material UI --> Theme!?
? --> Google Fonts (IBM)



*/
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ApiDataContext } from "./Context/ApiDataContext";
import Location from "./Components/Location";
import Weather from "./Components/Weather";
import UnderLine from "./Components/UnderLine";
import axios from "axios";
import { useEffect, useState } from "react";
import { Description } from "@mui/icons-material";
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

function App() {
  let [temp, setTemp] = useState({
    id: null,
    deg: null,
    description: "",
    wind: "",
    humidity: "",
    icon: "",
    city: "",
    country: "",
    date: "",
  });
  let [chart, setChart] = useState();
  let [boxData, setBoxData] = useState();
  useEffect(() => {
    let dailyData = {};
    let control = new AbortController();
    let url =
      "https://api.openweathermap.org/data/2.5/forecast?lat=29.8&lon=31.3&units=metric&appid=578ff1a0d461727b62f5710a416815ac";

    axios
      .get(url, { signal: control.signal })
      .then(function (response) {
        console.log(response);
        let chartData = response.data.list.slice(0, 8);
        console.log(chartData);
        // handle success
        // * Main Data
        let temperature = Math.round(response.data.list[0].main.temp);
        let description = response.data.list[0].weather[0].main;
        let id = response.data.list[0].weather[0].id;
        let wind = response.data.list[0].wind.speed;
        let humidity = response.data.list[0].main.humidity;
        let icon = response.data.list[0].weather[0].icon;
        let city = response.data.city.name;
        let country = response.data.city.country;
        setTemp({
          id,
          deg: temperature,
          description,
          wind,
          humidity,
          icon,
          city,
          country,
        });

        // * Chart Data
        let formattedData = chartData.map((item) => {
          let date = new Date(item.dt * 1000);
          let hour = date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          });
          return {
            hour: hour,
            temp: Math.round(item.main.temp),
          };
        });
        setChart(formattedData);

        // * Right Box Data
        response.data.list.forEach((item) => {
          let date = new Date(item.dt * 1000);
          let day = date.toLocaleDateString("en-US", {
            weekday: "long",
          });
          if (!dailyData[day]) {
            dailyData[day] = {
              id: item.dt,
              day: day,
              state: item.weather[0].description,
              deg: Math.round(item.main.temp),
              i: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
            };
          }
        });
        let formatted = Object.values(dailyData).slice(0, 5);
        setBoxData(formatted);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });

    return () => {
      control.abort();
    };
  }, []);
  return (
    <ApiDataContext.Provider value={{ temp, chart, boxData }}>
      <div className="h-screen px-9">
        <ThemeProvider theme={theme}>
          <div className="grid h-full grid-rows-8">
            <Location />
            <Weather />
            <UnderLine />
          </div>
        </ThemeProvider>
      </div>
    </ApiDataContext.Provider>
  );
}

export default App;

/*
✅ 1. تحديد الموقع تلقائيًا (Geolocation API)

لما المستخدم يفتح الموقع، التطبيق يجيب الطقس بناءً على الموقع الحالي.

باستخدام navigator.geolocation في JavaScript.

✅ 2. واجهة تفاعلية وجذابة //TODO Done

خلفيات ديناميكية تتغير حسب حالة الطقس (مثلاً: شمس، مطر، ثلج).

Animations باستخدام CSS أو مكتبات زي GSAP أو Framer Motion.

Dark Mode / Light Mode.

✅ 3. توقعات لعدة أيام //TODO Done

إضافة Forecast لـ 5 أو 7 أيام.

عرضها في بطاقات Cards أو جدول.

✅ 4. البحث المتطور

Autocomplete Search لما تكتب اسم مدينة.

اقتراح مدن بناءً على البحث باستخدام API زي Google Places.

✅ 5. إشعارات الطقس (Weather Alerts)

لو فيه تحذير من عاصفة أو أمطار في منطقتك، يطلع إشعار.

ممكن تعتمد على بيانات من نفس الـ API لو بيدعم التنبيهات.

✅ 6. دعم لغات متعددة

إضافة خيار تغيير اللغة (عربي / إنجليزي).

ممكن تستخدم مكتبة زي i18next للترجمة.

✅ 7. الأيقونات الديناميكية //TODO Done

استخدام Weather Icons Pack زي Weather Icons
 أو SVG متحركة.

✅ 8. حفظ آخر المدن

لو المستخدم بحث عن مدينة قبل كده، تظهر له في قائمة سريعة.

باستخدام localStorage.

✅ 9. واجهة تفاعلية للخرائط //TODO Done

عرض حالة الطقس على خريطة باستخدام:

Leaflet.js

Google Maps API

تحديد درجة الحرارة أو المطر في كل مكان.

✅ 10. تحويل وحدات الحرارة

زرار للتبديل بين Celsius ↔ Fahrenheit.

✅ 11. الواجهة الصوتية (Voice Commands)

المستخدم يقول: "What's the weather in Cairo?" والتطبيق يجيب له الطقس.

باستخدام Web Speech API.

✅ 12. دعم الوضع بدون إنترنت (Offline Mode)

لو الانترنت قطع، يعرض آخر بيانات محفوظة.

باستخدام Service Workers وPWA.

✅ 13. مؤشرات إضافية //TODO Done

مؤشر جودة الهواء (Air Quality Index).

نسبة الرطوبة، الضغط الجوي، اتجاه الرياح.

✅ 14. خلفية Live Video

بدل صورة ثابتة، اعمل فيديو قصير للحالة الجوية في الخلفية (مثلاً: مطر بيتساقط).
*/

// !Plane
/*
✅ 1. تحديد الموقع تلقائيًا (Geolocation API)

لما المستخدم يفتح الموقع، التطبيق يجيب الطقس بناءً على الموقع الحالي.

باستخدام navigator.geolocation في JavaScript.

✅ 2. واجهة تفاعلية وجذابة

خلفيات ديناميكية تتغير حسب حالة الطقس (مثلاً: شمس، مطر، ثلج).

Animations باستخدام CSS أو مكتبات زي GSAP أو Framer Motion.

Dark Mode / Light Mode.

✅ 3. توقعات لعدة أيام

إضافة Forecast لـ 5 أو 7 أيام.

عرضها في بطاقات Cards أو جدول.

✅ 4. البحث المتطور

Autocomplete Search لما تكتب اسم مدينة.

اقتراح مدن بناءً على البحث باستخدام API زي Google Places.

✅ 5. إشعارات الطقس (Weather Alerts)

لو فيه تحذير من عاصفة أو أمطار في منطقتك، يطلع إشعار.

ممكن تعتمد على بيانات من نفس الـ API لو بيدعم التنبيهات.

✅ 6. دعم لغات متعددة

إضافة خيار تغيير اللغة (عربي / إنجليزي).

ممكن تستخدم مكتبة زي i18next للترجمة.

✅ 7. الأيقونات الديناميكية

استخدام Weather Icons Pack زي Weather Icons
 أو SVG متحركة.

✅ 8. حفظ آخر المدن

لو المستخدم بحث عن مدينة قبل كده، تظهر له في قائمة سريعة.

باستخدام localStorage.

✅ 9. واجهة تفاعلية للخرائط

عرض حالة الطقس على خريطة باستخدام:

Leaflet.js

Google Maps API

تحديد درجة الحرارة أو المطر في كل مكان.

✅ 10. تحويل وحدات الحرارة

زرار للتبديل بين Celsius ↔ Fahrenheit.

✅ 11. الواجهة الصوتية (Voice Commands)

المستخدم يقول: "What's the weather in Cairo?" والتطبيق يجيب له الطقس.

باستخدام Web Speech API.

✅ 12. دعم الوضع بدون إنترنت (Offline Mode)

لو الانترنت قطع، يعرض آخر بيانات محفوظة.

باستخدام Service Workers وPWA.

✅ 13. مؤشرات إضافية

مؤشر جودة الهواء (Air Quality Index).

نسبة الرطوبة، الضغط الجوي، اتجاه الرياح.

✅ 14. خلفية Live Video

بدل صورة ثابتة، اعمل فيديو قصير للحالة الجوية في الخلفية (مثلاً: مطر بيتساقط).

🔥 تحب أكتب لك خطة متكاملة لمشروع احترافي للطقس تشمل كل الحاجات دي + الكود الأساسي؟ ولا أبدأ لك بـ الكود الأساسي لمشروع بسيط وبعد كده نطوره خطوة خطوة؟

You said:
لا اكتبلي الخطة
ChatGPT said:

إليك الخطة المتكاملة لمشروع Weather App احترافي تشمل المراحل، المزايا، والتقنيات:

✅ المرحلة 1: الأساسيات (MVP)

الهدف: عمل تطبيق بسيط يعرض حالة الطقس لمدينة معينة.
المزايا:

إدخال اسم المدينة يدويًا.

عرض درجة الحرارة، الوصف، الأيقونة.

استخدام OpenWeatherMap API أو WeatherAPI.

وحدات الحرارة: Celsius.

التقنيات:

HTML, CSS, JavaScript (أو React لو عايز).

fetch API لجلب البيانات.

API Key مخزنة في ملف آمن.

✅ المرحلة 2: تحسين التجربة

الهدف: جعل التطبيق تفاعلي وجذاب.
الإضافات:

تصميم واجهة حديثة باستخدام Flexbox / Grid.

خلفيات ديناميكية تتغير حسب حالة الطقس.

أيقونات الطقس (باستخدام مكتبة مثل Weather Icons أو SVGs).

Error Handling لو المدينة مش موجودة.

✅ المرحلة 3: الوظائف المتقدمة

الهدف: إضافة مزايا تجعل التطبيق عملي أكثر.
الإضافات:

تحديد الموقع تلقائيًا باستخدام navigator.geolocation.

توقعات 5 أيام (باستخدام API forecast endpoint).

تغيير اللغة (عربي / إنجليزي).

تحويل الوحدات (Celsius ↔ Fahrenheit).

البحث المتطور مع Autocomplete (باستخدام مكتبة أو API مثل Google Places).

✅ المرحلة 4: الاحترافية والـ UX القوي

الهدف: تطوير تطبيق شبه احترافي.
الإضافات:

خرائط تفاعلية (Leaflet.js أو Google Maps API) لعرض حالة الطقس في أماكن متعددة.

حفظ آخر المدن في localStorage.

Dark Mode / Light Mode.

Animations باستخدام CSS أو مكتبة مثل GSAP.

مؤشرات إضافية: جودة الهواء، الرطوبة، سرعة الرياح.

✅ المرحلة 5: مزايا متقدمة جدًا (للتميز)

الهدف: تحويل التطبيق لمنتج متكامل.
الإضافات:

إشعارات الطقس (تنبيه بالعواصف أو الأمطار).

واجهة صوتية (Voice Commands) باستخدام Web Speech API.

الوضع بدون إنترنت (Offline Mode) عن طريق Service Workers.

تحويله إلى Progressive Web App (PWA) ليشتغل كتطبيق موبايل.

خلفيات Live Video حسب الطقس (مثلاً فيديو لمطر أو شمس).

إضافة رسوم بيانية لتوقعات الطقس (باستخدام Chart.js أو Recharts).

✅ الهيكل العام للتطبيق (Architecture)

Frontend:

HTML, CSS, JavaScript (أو React إذا عايز SPA).

تصميم مرن (Responsive Design) باستخدام CSS Grid/Flexbox.

API Integration:

OpenWeatherMap API (للحالة الحالية والتوقعات).

Google Places API (للـ Autocomplete).

التخزين:

localStorage لتخزين المدن.

الإصدارات المستقبلية:

PWA + Offline Mode.

✅ الخطة الزمنية المقترحة
المرحلة	المدة
المرحلة 1 (MVP)	يومين
المرحلة 2 (تحسين واجهة)	يومين
المرحلة 3 (وظائف متقدمة)	3 أيام
المرحلة 4 (احترافية)	4 أيام
المرحلة 5 (مزايا متقدمة جدًا)	أسبوع
*/
