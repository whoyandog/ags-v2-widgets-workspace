{
  description = "AGS v2 widgets";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs { inherit system; };
        agsPkg = if pkgs ? ags then pkgs.ags else pkgs.aylurs-gtk-shell;
      in
      {
        devShells.default = pkgs.mkShell {
          packages = [
            agsPkg
            pkgs.gjs
            pkgs.gobject-introspection
            pkgs.glib
            pkgs.gtk4
            pkgs.gtk4-layer-shell
            pkgs.playerctl
            pkgs.wireplumber
            pkgs.nodejs_22
            pkgs.typescript
            pkgs.typescript-language-server
            pkgs.watchexec
            pkgs.dart-sass
            pkgs.ripgrep
            pkgs.fd
          ];

          shellHook = ''
            export GI_TYPELIB_PATH="${pkgs.gtk4}/lib/girepository-1.0:${pkgs.glib}/lib/girepository-1.0:$GI_TYPELIB_PATH"
            export LD_LIBRARY_PATH="${pkgs.gtk4}/lib:${pkgs.glib.out}/lib:$LD_LIBRARY_PATH"
            echo "Dev shell ready."
            echo "Run: npm install"
            echo "Run: npm run dev:watch"
          '';
        };

        apps = {
          dev = {
            type = "app";
            program = "${pkgs.writeShellScript "ags-dev" ''
              set -euo pipefail
              exec ags run --gtk4 src/app.ts
            ''}";
          };

        };
      });
}
