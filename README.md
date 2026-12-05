# Conormanning.com
A *very* basic (currently) static site that is hosted in AWS via S3 and cloudfront.

## Local Development
> Requires: npm, task
1. Clone it down
2. `npm install`
3. `task start` 

## Build and Deploy
>Requires: AWS cli, task
### Tasks
1. `aws login`
1. `task site:deploy`

### Manual 
1. Add `S3_BUCKET` and `DISTRIBUTION_ID` to `env`
2. `npx @11ty/eleventy'
3. `aws s3 sync _site <bucket_name>`
4. (optional) Invalidate the cloudfront cache.

## TODO
- Make taskfile actually work in multiple systems.
- Better deployment process, then pipeline
    - Automate in github actions.
- System Diagrams
- Contact Form
