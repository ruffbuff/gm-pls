# Issues and pull requests

English and Russian are welcome. Use one issue per problem. Remove tokens, account details and private messages from screenshots and logs.

| Area | Issue | Pull request |
| --- | --- | --- |
| `app` | Include the version, steps, expected and actual results. For an idea, describe the problem and proposed change. | Public documentation and examples. Report application code changes through Issues while the source is private. |
| `builds` | Link the build and specify patch, stage and issue. Report attribution or removal requests here too. | Submit one build or correction at a time. Follow the checklist below. |

## Submit a build

1. Copy [template.json](template.json) to `builds/your-build.json`. Use lowercase Latin letters, digits and hyphens.
2. Fill in the author, patch, stage and a short original description. Paste the entire exported Grind Me Pls JSON object into the outer `build` field.
3. Only submit your work or material you have permission to publish under [CC BY 4.0](builds/LICENSE). Set `rights` to `own` or `permission` and document any permission. Check for private information.
4. Run `node tools/check.mjs`, then `node tools/check.mjs --only`. Include the build and updated `index.json` in the same PR.
5. Link related issues with `Refs #123`. Maintainers label each issue and PR, then close fixed app issues with a link to the release containing the fix.

## По-русски

Для ошибки приложения укажите версию, шаги, ожидаемый и фактический результат. Для оверлея добавьте режим экрана. Идеи оформляйте отдельно. Удалите личные данные. Для приложения принимаем PR с изменениями публичной документации. Ошибки закрываем со ссылкой на выпуск.

Для билда скопируйте [шаблон](template.json) в `builds/your-build.json`, укажите автора, патч и этап. В поле `build` вставьте весь экспорт из приложения. Публикуйте свои работы или приложите разрешение на CC BY 4.0. Запустите обе команды из шага 4 и добавьте обновлённый индекс в тот же PR. Для исправления или удаления укажите ссылку на билд в Issue.
