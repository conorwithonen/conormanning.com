# Conormanning.com
A *very* basic (currently) static site that is hosted in AWS via S3 and cloudfront.

## Local Development
> Requires: npm
1. Clone it down
2. `npm install`
3. `npm run start` from here you can also chose to start the css watching in another terminal. `npx @tailwindcss/cli -i ./src/static/input.css -o ./src/static/output.css --watch`

## Build and Deploy
>Requires: AWS cli
### Tasks
1. `task deploy`

### Manual 
1. Add `S3_BUCKET` and `DISTRIBUTION_ID` to `.env`
2. `npx @11ty/eleventy'
3. `aws s3 sync _site <bucket_name>`
4. (optional) Invalidate the cloudfront cache.

## TODO
- Make taskfile actually work in multiple systems.
- Better deployment process, then pipeline
    - Fix the Taskfile then automate in github actions.
- System Diagrams
- Contact Form
