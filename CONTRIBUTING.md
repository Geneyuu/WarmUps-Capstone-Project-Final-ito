# How we work

## Branches

| Branch    | What it is                                                        |
| --------- | ----------------------------------------------------------------- |
| `master`  | Always works. This is the version we demo and build the APK from. |
| `develop` | Finished tasks are combined and tested here.                      |
| task      | One branch for each task, made from `develop`.                    |

Name task branches `type/short-name`, in lowercase with dashes:

| Type        | Use it for                                      | Example                    |
| ----------- | ----------------------------------------------- | -------------------------- |
| `feat/`     | A new feature or screen                         | `feat/profile-photo`       |
| `fix/`      | A bug fix                                       | `fix/timer-skips-a-second` |
| `chore/`    | Setup, packages, cleanup                        | `chore/update-expo`        |
| `docs/`     | README and guides                               | `docs/branching-guide`     |
| `refactor/` | Code changes that keep the app working the same | `refactor/home-screen`     |

## Steps for every task

1. Start from the newest `develop`:

    ```bash
    git checkout develop
    git pull origin develop
    git checkout -b feat/short-name
    ```

2. Make your changes, then check them:

    ```bash
    npm run format
    npm run lint
    npx expo start
    ```

    Test the change on your phone with Expo Go.

3. Commit:

    ```bash
    git add .
    git commit -m "feat: add profile photo"
    ```

4. Merge into `develop`. On GitHub, push the branch and open a pull request into `develop`. Or merge on your computer:

    ```bash
    git checkout develop
    git merge --no-ff feat/short-name
    git push origin develop
    git branch -d feat/short-name
    ```

    `--no-ff` keeps a merge commit, so the history shows each task as one group.

## Updating master

Only when `develop` works on a real phone:

```bash
git checkout master
git pull origin master
git merge --no-ff develop
git push origin master
```

## Commit messages

Write `type: what changed`, short and in lowercase. Use the same types as the branches.

- `feat: add search filter chips`
- `fix: stop the voice when leaving the workout`
- `chore: update Expo to SDK 58`
- `docs: explain the branches`

## Rules

- Never commit straight to `master` or `develop`.
- One task per branch. Merge it within a few days so it does not fall behind.
- Run `npm run format` and `npm run lint`, and test on Expo Go, before merging.
- Add packages with `npx expo install package-name` so the version matches Expo SDK 58.
