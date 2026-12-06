{
  pkgs,
  wrappedAgs,
}: let
  shellPkgs = [wrappedAgs pkgs.nodejs pkgs.alejandra pkgs.statix pkgs.deadnix];
in {
  default = pkgs.mkShell {
    nativeBuildInputs = shellPkgs;
  };

  dev = pkgs.mkShell {
    nativeBuildInputs = shellPkgs;

    shellHook = ''
      ags run -d .
    '';
  };

  init = pkgs.mkShell {
    nativeBuildInputs = shellPkgs;

    shellHook = ''
      ${pkgs.nodejs}/bin/npm ci

      ags types -d ./

      AGS_SHARE="${wrappedAgs}/share/ags/js"

      if [ -d "$AGS_SHARE" ]; then
        ln -sfn "$AGS_SHARE" ./node_modules/ags
      fi
    '';
  };
}
