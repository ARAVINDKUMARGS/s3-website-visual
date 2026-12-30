# s3-website-visual

An animated, beginner-friendly diagram: AravindKumar opens his display shop (an S3 bucket) to the public, using ACLs and no bucket policy. #Buildwithvinit

| Shop | AWS |
|---|---|
| Shop / items | Bucket / website files |
| Front window / sorry board | index.html / error.html |
| Permission sticker | Object ACL |
| Main shutter | Block Public Access |
| Shop address | Website endpoint |

## Safety
- Upload only public website files. Never put access keys or private data in the bucket or this project.
- The S3 website endpoint is HTTP only. Use CloudFront for HTTPS.
- AWS recommends keeping ACLs disabled for most use cases. This method is for learning.

## Steps
1. **Bucket setup:** create a globally unique bucket in `ap-south-1`. Object Ownership: ACLs enabled, Bucket owner preferred. Untick Block all public access and acknowledge. Properties, Static website hosting: enable, `index.html`, `error.html`. No bucket policy.
2. **Console:** open bucket, Upload, add `index.html`, `error.html`, `css/`, `js/`, Upload.
3. **CMD:** install AWS CLI v2, then run the commands below.
4. **Git Bash:** same commands, then verify with `aws s3 ls`.
5. **WinSCP:** New Site, File protocol Amazon S3, enter Access Key ID and Secret Access Key, Login, open bucket, drag and drop, Properties, give Everyone (Others) Read.
6. **Public ACL:** select all files and folders, Actions, Make public using ACL. Private files return 403. Re-uploaded files need `public-read` again.
7. **Errors:** see below.
8. **Workflow:** computer → tool → Internet → bucket → ACL → endpoint → browser.

## Commands
```bash
aws --version
aws configure          # key ID, secret, ap-south-1, json
cd path/to/website     # the folder holding YOUR index.html
aws s3 sync . s3://BUCKET-NAME --acl public-read --exclude ".git/*"
aws s3 ls s3://BUCKET-NAME --recursive
# sync skips unchanged files; this re-uploads all and re-applies the ACL
aws s3 cp . s3://BUCKET-NAME --recursive --acl public-read --exclude ".git/*"
```
Endpoint: `http://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com`

## Common errors
| Problem | Fix |
|---|---|
| 403 Access Denied | Apply public-read; check Block Public Access. Missing files can also return 403. |
| 404 NoSuchKey | Check name, case and folder. |
| NoSuchWebsiteConfiguration | Enable static website hosting. |
| AccessControlListNotSupported | Enable ACLs in Object Ownership. |
| Make public using ACL greyed out | Enable ACLs and select items. |
| Account-level Block Public Access on | Review account settings (affects all buckets) and organization policies. |
| Page downloads | Fix Content-Type, then re-apply public-read. |
| CLI credentials missing | `aws configure`, then `aws sts get-caller-identity`. |

## Legend
📄 upload, 🔑 credentials, ✉️ HTTP request, ✅ page loaded, ❌ 403, 🔒 ACL check, 🔍 troubleshooting.

## Run locally
Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000.

## GitHub Pages
Push these files to the root of a repository. Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.

## Structure
```
index.html   css/style.css   js/app.js   .nojekyll   LICENSE   README.md
```

## Customize
Edit `STEPS`, `ERRORS` and `draw()` in `js/app.js`; colors are variables at the top of `css/style.css`. The font loads from Google Fonts and falls back to system fonts offline.
