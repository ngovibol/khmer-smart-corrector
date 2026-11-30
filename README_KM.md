# Khmer Smart Corrector

កម្មវិធីកែតម្រូវអក្ខរាវិរុទ្ធ និងវេយ្យាករណ៍ភាសាខ្មែរ (AI + វចនានុក្រម)។

## មុខងារកំណែដំបូង
- ប្រអប់បញ្ចូលអត្ថបទ និងបង្ហាញលទ្ធផល
- កែពាក្យមូលដ្ឋានតាម `server/dictionary.json`
- ភ្ជាប់ AI តាម API នៅផ្នែក Server
- ចម្លង លុប និងទាញយក TXT
- រៀបចំគម្រោងសម្រាប់ Android APK និង Windows EXE

## ដំណើរការលើកុំព្យូទ័រ
ត្រូវមាន Node.js 20 ឬថ្មីជាងនេះ។
1. បើក Terminal ក្នុងថតគម្រោង
2. រត់ `npm install`
3. រត់ Server៖ `npm run server`
4. បើក Terminal មួយទៀត រត់ `npm run start`
5. បើកអាសយដ្ឋានដែល Vite បង្ហាញ (ជាទូទៅ http://localhost:5173)

ចំណាំ៖ Vite development server មិន proxy `/api` ដោយស្វ័យប្រវត្តិទេ។ សម្រាប់ការប្រើក្នុង local development សូមដាក់ proxy ក្នុង `vite.config.js` ឬបម្រើ frontend និង API ក្រោម domain ដូចគ្នា។ សម្រាប់ production សូម deploy API Server ទៅ hosting ដែលមាន HTTPS ហើយកំណត់អាសយដ្ឋាន API មុន build frontend៖ បង្កើតឯកសារ `.env.production` ដោយដាក់ `VITE_API_BASE_URL=https://your-api-domain.example` (ប្តូរជា domain ពិតរបស់អ្នក) រួច build ម្ដងទៀត។ Android និង Windows app ត្រូវការអាសយដ្ឋាន API Server ដែលអាចចូលប្រើបានតាមអ៊ីនធឺណិត។

## បើក AI
- បង្កើត `.env` ដោយចម្លងពី `.env.example`
- កំណត់ `OPENAI_API_KEY` និង `OPENAI_MODEL` នៅលើម៉ាស៊ីន Server
- កុំដាក់ API Key ក្នុង JavaScript ខាងមុខ ឬ commit ទៅ GitHub
- ដំណើរការ `npm run server`

## បង្កើត APK និង EXE
គម្រោងមាន GitHub Actions workflow នៅ `.github/workflows/build.yml`។
1. Upload project ទៅ GitHub repository របស់អ្នក
2. ចូលផ្ទាំង Actions
3. ជ្រើសរើស “Build Android APK and Windows EXE”
4. ចុច Run workflow
5. ពេលបញ្ចប់ ចូល workflow run ហើយទាញយក Artifacts

សម្រាប់ APK នេះជាកំណែ debug សម្រាប់សាកល្បង។ ការចែកចាយជាផ្លូវការត្រូវបង្កើត signed release APK/AAB។
Windows build បង្កើត installer និង portable EXE។

## សំខាន់
បញ្ជីពាក្យក្នុងកំណែដំបូងគ្រាន់តែជាគំរូតូច មិនមែនជាវចនានុក្រមខ្មែរពេញលេញទេ។ AI ក៏អាចមានកំហុស ដូច្នេះត្រូវពិនិត្យលទ្ធផលមុនប្រើក្នុងលិខិត ឬឯកសារផ្លូវការ។
