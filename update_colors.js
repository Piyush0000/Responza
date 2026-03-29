const fs = require('fs');
const files = [
  "src/components/ui/Dropdown.module.css",
  "src/components/survey/SwipeCardStack.module.css",
  "src/components/survey/SurveyCard.module.css",
  "src/components/rewards/RewardCard.module.css",
  "src/app/surveys/[id]/surveyDetail.module.css",
  "src/app/rewards/rewards.module.css",
  "src/app/dashboard.module.css",
  "src/app/create/create.module.css"
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/color:\s*var\(--color-primary-light\)/g, 'color: var(--color-primary)');
  fs.writeFileSync(file, content);
}
console.log("Updated colors");
