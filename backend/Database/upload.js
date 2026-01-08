require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const csv = require("csv-parser");

// إعداد Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("❌ خطأ: تأكد من ضبط متغيرات البيئة في .env");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// مسار ملف CSV
const csvFilePath = "F:/pdf/project/cvs/cvs data base/Resume/Resume.csv"; // تأكد من صحة المسار

// قائمة لتخزين البيانات قبل إرسالها
const results = [];

// قراءة ملف CSV وتحويله إلى JSON
fs.createReadStream(csvFilePath)
    .pipe(csv())
    .on("data", (row) => {
        results.push({
            id: row["ID"],
            resume_text: row["Resume_str"],
            category: row["Category"],
        });
    })
    .on("end", async () => {
        console.log(`📂 عدد السجلات المستخرجة: ${results.length}`);

        // رفع البيانات على شكل دفعات لتجنب الأخطاء
        const batchSize = 100;
        for (let i = 0; i < results.length; i += batchSize) {
            const chunk = results.slice(i, i + batchSize);

            const { error } = await supabase.from("resumes").insert(chunk);
            if (error) {
                console.error("❌ خطأ أثناء رفع البيانات:", error);
            } else {
                console.log(`✅ تم رفع ${chunk.length} سجل إلى Supabase`);
            }
        }
    });
