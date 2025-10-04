#!/bin/sh
if [ -z "$husky_skip_init" ]; then
  debug () {
    [ "$HUSKY_DEBUG" = "1" ] && echo "husky (debug) - $1"
  }

  readonly hook_name="$(basename -- "$0")"
  debug "starting $hook_name..."

  if [ "$HUSKY" = "0" ]; then
    debug "HUSKY env variable is set to 0, skipping hook"
    exit 0
  fi

  export husky_skip_init=1
  if [ -f "$HUSKY_GIT_PARAMS" ]; then
    . "$HUSKY_GIT_PARAMS"
  fi

  if [ -f ~/.huskyrc ]; then
    . ~/.huskyrc
  fi
fi
